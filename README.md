from pathlib import Path

readme = r'''# 💰 Expense Tracker — React Native

A modern, polished **Expense Tracker mobile application** built with **React Native, Expo, TypeScript, and Expo Router**.

This project was created as a hands-on React Native learning project, with a focus on understanding real-world mobile UI development, component architecture, state management, navigation, forms, local persistence, and responsive design.

> **Note:** The project is intentionally focused on local/offline expense tracking and does not require a backend.

---

## 📱 Preview

The main dashboard of the application is shown below.

> Place your homepage screenshot at `assets/homepage.png`.

![Expense Tracker Homepage](assets/homepage.png)

---

## ✨ Features

### Dashboard

- 💰 Dynamic balance calculation
- 📈 Total income
- 📉 Total expenses
- 🧾 Recent transactions
- ➕ Quick access to add transactions
- 📱 Responsive mobile-first interface

### Transaction Management

- Add new transactions
- Delete transactions
- Income and expense transaction types
- Transaction categories
- Dynamic transaction list
- Automatic balance recalculation

### Transaction Form

- Transaction title
- Amount input
- Income / Expense selector
- Category selector
- Form validation
- Numeric keyboard for amount input
- Keyboard-aware form layout

### Local Persistence

- Transactions are stored locally using AsyncStorage
- Data remains available after closing and reopening the application
- Automatic synchronization between application state and local storage

### UI / UX

- Modern reference-inspired interface
- Consistent spacing and typography
- Reusable UI components
- Interactive Pressable elements
- Responsive category chips
- Clean transaction cards
- Visual distinction between income and expenses
- Mobile-friendly form experience

---

# 🛠️ Tech Stack

## Core

| Technology | Purpose |
|---|---|
| **React Native** | Cross-platform mobile application development |
| **Expo** | React Native development platform and tooling |
| **TypeScript** | Static typing and safer application development |
| **Expo Router** | File-based navigation |
| **React** | Component-based UI and state-driven rendering |

## State & Data

| Technology | Purpose |
|---|---|
| **React `useState`** | Local component state |
| **React `useEffect`** | Side effects and storage synchronization |
| **React Context API** | Shared transaction state |
| **AsyncStorage** | Local persistent storage |
| **JSON** | Serialization/deserialization of stored transactions |

## React Native APIs / Components

The project also provides hands-on experience with:

- `View`
- `Text`
- `TextInput`
- `Pressable`
- `FlatList`
- `StyleSheet`
- `KeyboardAvoidingView`
- `Platform`
- Flexbox
- Conditional styling
- Controlled inputs
- List rendering
- Component props

---

# 🧰 Development Tools

- **Node.js**
- **npm**
- **Expo CLI**
- **VS Code**
- **Android Emulator / Physical Android Device**
- **Git**
- **GitHub**

---

# 🏗️ Architecture

The application follows a simple component-based architecture with shared transaction state.

```text
                    ┌──────────────────────┐
                    │      Root Layout     │
                    │     Expo Router      │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │ TransactionProvider  │
                    │   React Context API  │
                    └──────────┬───────────┘
                               │
                  ┌────────────┴────────────┐
                  │                         │
                  ▼                         ▼
          ┌───────────────┐        ┌──────────────────┐
          │ Home Screen   │        │ Add Transaction  │
          │               │        │     Screen       │
          └───────┬───────┘        └────────┬─────────┘
                  │                         │
                  │                         │
                  └──────────┬──────────────┘
                             ▼
                  ┌──────────────────────┐
                  │   Transaction State  │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │     AsyncStorage     │
                  │   Local Persistence  │
                  └──────────────────────┘