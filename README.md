# 💰 FinTrack – Control de Finanzas Personales

Aplicación Angular completa para gestionar tus finanzas personales con registro de ingresos, gastos, gráficas y reportes detallados.

## 🎯 Características

- 💵 Registro de ingresos y gastos
- 📊 Gráficas interactivas (Chart.js)
- 📈 Reportes y estadísticas
- 🏷️ Categorías personalizables
- 📅 Filtros por fecha y categoría
- 🔐 Guards de autenticación
- 🎨 Diseño moderno con Angular Material
- 💾 Almacenamiento local
- 📱 Diseño responsive

## 🛠️ Tecnologías

- **Angular** 17+
- **Angular Material** - Componentes UI
- **RxJS** - Programación reactiva
- **Reactive Forms** - Formularios reactivos
- **Chart.js** - Gráficas
- **Angular Router** - Routing avanzado
- **Guards** - Protección de rutas
- **TypeScript** - Lenguaje principal

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Instalar Chart.js
npm install chart.js ng2-charts

# Ejecutar en desarrollo
ng serve

# Compilar para producción
ng build --prod
```

## 🚀 Uso

1. **Registrar transacción:** Agrega ingresos o gastos desde el formulario
2. **Ver gráficas:** Consulta visualización de tus finanzas
3. **Filtrar datos:** Usa filtros por fecha, categoría o tipo
4. **Ver reportes:** Accede a estadísticas detalladas
5. **Gestionar categorías:** Crea y edita categorías personalizadas

## 📁 Estructura del Proyecto

```
fintrack/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── transaction-form/
│   │   │   ├── transaction-list/
│   │   │   ├── dashboard/
│   │   │   └── charts/
│   │   ├── models/
│   │   │   └── transaction.model.ts
│   │   ├── services/
│   │   │   ├── transaction.service.ts
│   │   │   └── auth.service.ts
│   │   ├── guards/
│   │   │   └── auth.guard.ts
│   │   └── app-routing.module.ts
│   └── assets/
└── README.md
```

## 🎨 Capturas

*Capturas de pantalla del proyecto*

## 🔗 Demo

[Ver Demo en StackBlitz](https://stackblitz.com/) o [GitHub Pages](https://github.com/tu-usuario/angular-portfolio/fintrack)

## 📝 Licencia

MIT License

---

**Desarrollado con ❤️ usando Angular**

