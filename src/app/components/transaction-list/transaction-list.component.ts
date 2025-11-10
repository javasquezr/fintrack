import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction, TransactionType } from '../../models/transaction.model';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.scss']
})
export class TransactionListComponent implements OnInit {
  transactions$: Observable<Transaction[]>;
  filteredTransactions: Transaction[] = [];
  filterType: TransactionType | 'all' = 'all';
  filterCategory: string = 'all';
  searchTerm: string = '';

  categories: string[] = [];

  constructor(private transactionService: TransactionService) {
    this.transactions$ = this.transactionService.getTransactions();
  }

  ngOnInit(): void {
    this.transactions$.subscribe(transactions => {
      this.filteredTransactions = transactions.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      this.updateCategories();
      this.applyFilters();
    });
  }

  /**
   * Actualizar lista de categorías
   */
  private updateCategories(): void {
    this.transactions$.subscribe(transactions => {
      const uniqueCategories = new Set(transactions.map(t => t.category));
      this.categories = Array.from(uniqueCategories);
    }).unsubscribe();
  }

  /**
   * Aplicar filtros
   */
  applyFilters(): void {
    this.transactions$.subscribe(transactions => {
      let filtered = [...transactions];

      // Filtrar por tipo
      if (this.filterType !== 'all') {
        filtered = filtered.filter(t => t.type === this.filterType);
      }

      // Filtrar por categoría
      if (this.filterCategory !== 'all') {
        filtered = filtered.filter(t => t.category === this.filterCategory);
      }

      // Filtrar por búsqueda
      if (this.searchTerm) {
        const search = this.searchTerm.toLowerCase();
        filtered = filtered.filter(t => 
          t.description.toLowerCase().includes(search) ||
          t.category.toLowerCase().includes(search)
        );
      }

      this.filteredTransactions = filtered.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    }).unsubscribe();
  }

  /**
   * Eliminar transacción
   */
  deleteTransaction(id: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta transacción?')) {
      this.transactionService.deleteTransaction(id);
    }
  }

  /**
   * Obtener clase CSS según el tipo
   */
  getTransactionClass(type: TransactionType): string {
    return type === 'income' ? 'income' : 'expense';
  }

  /**
   * Obtener icono según el tipo
   */
  getTransactionIcon(type: TransactionType): string {
    return type === 'income' ? 'arrow_downward' : 'arrow_upward';
  }
}

