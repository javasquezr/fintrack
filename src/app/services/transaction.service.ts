import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Transaction, TransactionSummary, CategorySummary, TransactionType } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private readonly STORAGE_KEY = 'fintrack_transactions';
  private transactionsSubject = new BehaviorSubject<Transaction[]>([]);
  public transactions$: Observable<Transaction[]> = this.transactionsSubject.asObservable();

  constructor() {
    this.loadTransactionsFromStorage();
  }

  /**
   * Cargar transacciones desde LocalStorage
   */
  private loadTransactionsFromStorage(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const transactions = JSON.parse(stored);
        const transactionsWithDates = transactions.map((t: any) => ({
          ...t,
          date: new Date(t.date),
          createdAt: new Date(t.createdAt),
          updatedAt: new Date(t.updatedAt)
        }));
        this.transactionsSubject.next(transactionsWithDates);
      } catch (error) {
        console.error('Error al cargar transacciones:', error);
        this.transactionsSubject.next([]);
      }
    }
  }

  /**
   * Guardar transacciones en LocalStorage
   */
  private saveTransactionsToStorage(transactions: Transaction[]): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(transactions));
      this.transactionsSubject.next(transactions);
    } catch (error) {
      console.error('Error al guardar transacciones:', error);
    }
  }

  /**
   * Obtener todas las transacciones
   */
  getTransactions(): Observable<Transaction[]> {
    return this.transactions$;
  }

  /**
   * Obtener transacción por ID
   */
  getTransactionById(id: string): Transaction | undefined {
    return this.transactionsSubject.value.find(t => t.id === id);
  }

  /**
   * Crear nueva transacción
   */
  createTransaction(transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>): Transaction {
    const newTransaction: Transaction = {
      ...transaction,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    const current = this.transactionsSubject.value;
    this.saveTransactionsToStorage([...current, newTransaction]);
    return newTransaction;
  }

  /**
   * Actualizar transacción
   */
  updateTransaction(id: string, updates: Partial<Transaction>): Transaction | null {
    const current = this.transactionsSubject.value;
    const index = current.findIndex(t => t.id === id);
    
    if (index === -1) {
      return null;
    }

    const updated: Transaction = {
      ...current[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const newTransactions = [...current];
    newTransactions[index] = updated;
    this.saveTransactionsToStorage(newTransactions);
    return updated;
  }

  /**
   * Eliminar transacción
   */
  deleteTransaction(id: string): boolean {
    const current = this.transactionsSubject.value;
    const filtered = current.filter(t => t.id !== id);
    this.saveTransactionsToStorage(filtered);
    return filtered.length < current.length;
  }

  /**
   * Obtener resumen de transacciones
   */
  getSummary(): TransactionSummary {
    const transactions = this.transactionsSubject.value;
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      transactionCount: transactions.length
    };
  }

  /**
   * Obtener resumen por categoría
   */
  getCategorySummary(type?: TransactionType): CategorySummary[] {
    const transactions = this.transactionsSubject.value;
    const filtered = type ? transactions.filter(t => t.type === type) : transactions;
    
    const summaryMap = new Map<string, CategorySummary>();
    
    filtered.forEach(transaction => {
      const existing = summaryMap.get(transaction.category);
      if (existing) {
        existing.total += transaction.amount;
        existing.count += 1;
      } else {
        summaryMap.set(transaction.category, {
          category: transaction.category,
          total: transaction.amount,
          count: 1,
          type: transaction.type
        });
      }
    });

    return Array.from(summaryMap.values()).sort((a, b) => b.total - a.total);
  }

  /**
   * Filtrar transacciones por fecha
   */
  getTransactionsByDateRange(startDate: Date, endDate: Date): Transaction[] {
    return this.transactionsSubject.value.filter(t => {
      return t.date >= startDate && t.date <= endDate;
    });
  }

  /**
   * Filtrar transacciones por tipo
   */
  getTransactionsByType(type: TransactionType): Transaction[] {
    return this.transactionsSubject.value.filter(t => t.type === type);
  }

  /**
   * Filtrar transacciones por categoría
   */
  getTransactionsByCategory(category: string): Transaction[] {
    return this.transactionsSubject.value.filter(t => t.category === category);
  }

  /**
   * Generar ID único
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}

