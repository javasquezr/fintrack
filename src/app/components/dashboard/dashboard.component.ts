import { Component, OnInit } from '@angular/core';
import { TransactionService } from '../../services/transaction.service';
import { TransactionSummary, CategorySummary } from '../../models/transaction.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  summary: TransactionSummary = {
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    transactionCount: 0
  };

  incomeCategories: CategorySummary[] = [];
  expenseCategories: CategorySummary[] = [];

  constructor(private transactionService: TransactionService) {}

  ngOnInit(): void {
    this.loadSummary();
    this.loadCategorySummary();
    
    // Actualizar cuando cambien las transacciones
    this.transactionService.getTransactions().subscribe(() => {
      this.loadSummary();
      this.loadCategorySummary();
    });
  }

  /**
   * Cargar resumen
   */
  private loadSummary(): void {
    this.summary = this.transactionService.getSummary();
  }

  /**
   * Cargar resumen por categoría
   */
  private loadCategorySummary(): void {
    this.incomeCategories = this.transactionService.getCategorySummary('income');
    this.expenseCategories = this.transactionService.getCategorySummary('expense');
  }

  /**
   * Obtener clase CSS para el balance
   */
  getBalanceClass(): string {
    return this.summary.balance >= 0 ? 'positive' : 'negative';
  }

  /**
   * Formatear moneda
   */
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(value);
  }
}

