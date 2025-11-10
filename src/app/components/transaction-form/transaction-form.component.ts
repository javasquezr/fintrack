import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Transaction, TransactionType, Category } from '../../models/transaction.model';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.scss']
})
export class TransactionFormComponent implements OnInit {
  @Input() transaction: Transaction | null = null;
  @Output() saved = new EventEmitter<Transaction>();
  @Output() cancelled = new EventEmitter<void>();

  transactionForm: FormGroup;
  isEditing = false;
  transactionTypes: { value: TransactionType; label: string }[] = [
    { value: 'income', label: 'Ingreso' },
    { value: 'expense', label: 'Gasto' }
  ];

  defaultCategories: Category[] = [
    { id: '1', name: 'Salario', type: 'income', icon: 'work', color: '#4caf50' },
    { id: '2', name: 'Freelance', type: 'income', icon: 'laptop', color: '#4caf50' },
    { id: '3', name: 'Alimentación', type: 'expense', icon: 'restaurant', color: '#f44336' },
    { id: '4', name: 'Transporte', type: 'expense', icon: 'directions_car', color: '#f44336' },
    { id: '5', name: 'Vivienda', type: 'expense', icon: 'home', color: '#f44336' },
    { id: '6', name: 'Entretenimiento', type: 'expense', icon: 'movie', color: '#f44336' },
    { id: '7', name: 'Salud', type: 'expense', icon: 'local_hospital', color: '#f44336' },
    { id: '8', name: 'Educación', type: 'expense', icon: 'school', color: '#f44336' }
  ];

  availableCategories: Category[] = [];

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService
  ) {
    this.transactionForm = this.fb.group({
      type: ['expense', Validators.required],
      amount: [0, [Validators.required, Validators.min(0.01)]],
      description: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      date: [new Date(), Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.transaction) {
      this.isEditing = true;
      this.transactionForm.patchValue({
        type: this.transaction.type,
        amount: this.transaction.amount,
        description: this.transaction.description,
        category: this.transaction.category,
        date: this.transaction.date
      });
    }

    // Actualizar categorías disponibles cuando cambia el tipo
    this.transactionForm.get('type')?.valueChanges.subscribe(type => {
      this.updateAvailableCategories(type);
    });

    this.updateAvailableCategories(this.transactionForm.get('type')?.value);
  }

  /**
   * Actualizar categorías disponibles según el tipo
   */
  private updateAvailableCategories(type: TransactionType): void {
    this.availableCategories = this.defaultCategories.filter(c => c.type === type);
    
    // Si no hay categoría seleccionada o la categoría no es válida para el tipo, resetear
    const currentCategory = this.transactionForm.get('category')?.value;
    if (!this.availableCategories.find(c => c.name === currentCategory)) {
      this.transactionForm.patchValue({ category: '' });
    }
  }

  /**
   * Guardar transacción
   */
  onSubmit(): void {
    if (this.transactionForm.valid) {
      const formValue = this.transactionForm.value;
      const transactionData = {
        ...formValue,
        date: new Date(formValue.date)
      };

      let savedTransaction: Transaction;
      if (this.isEditing && this.transaction) {
        savedTransaction = this.transactionService.updateTransaction(
          this.transaction.id,
          transactionData
        )!;
      } else {
        savedTransaction = this.transactionService.createTransaction(transactionData);
      }

      this.saved.emit(savedTransaction);
      this.transactionForm.reset({
        type: 'expense',
        amount: 0,
        description: '',
        category: '',
        date: new Date()
      });
    }
  }

  /**
   * Cancelar
   */
  onCancel(): void {
    this.cancelled.emit();
  }

  /**
   * Obtener mensaje de error
   */
  getErrorMessage(fieldName: string): string {
    const field = this.transactionForm.get(fieldName);
    if (field?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (field?.hasError('minlength')) {
      return `Mínimo ${field.errors?.['minlength'].requiredLength} caracteres`;
    }
    if (field?.hasError('min')) {
      return `El valor mínimo es ${field.errors?.['min'].min}`;
    }
    return '';
  }
}

