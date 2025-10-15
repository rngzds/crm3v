import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Statements from './components/dsEmployee/Statements';
import StatementDetails from './components/dsEmployee/StatementDetails';
import Orders from './components/dsEmployee/Orders';
import OrderDetails from './components/dsEmployee/OrderDetails';
import CreateOrder from './components/dsEmployee/CreateOrder';
import OrderEdit from './components/dsEmployee/OrderEdit';
import SelectProductDictionary from './components/dsEmployee/SelectProductDictionary';
import DirectorOrders from './components/dsDirector/Orders';
import DirectorOrderDetails from './components/dsDirector/OrderDetails';
import DirectorStatementDetails from './components/dsDirector/StatementDetails';
import UnderwriterStatements from './components/underwriter/Statements';
import UnderwriterStatementDetails from './components/underwriter/StatementsDetails';
import ComplianceManagerStatements from './components/complianceManager/Statements';
import ComplianceManagerStatementDetails from './components/complianceManager/StatementsDetails';
import ActuaryStatements from './components/actuary/Statements';
import ActuaryStatementDetails from './components/actuary/StatementsDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Главная страница - перенаправляем на распоряжения директора для тестирования */}
          <Route path="/" element={<Navigate to="/dsDirector/orders" replace />} />
          
          {/* Маршруты для dsEmployee (сотрудник) */}
          <Route path="/dsEmployee/statements" element={<Statements />} />
          <Route path="/dsEmployee/statements/details" element={<StatementDetails />} />
          <Route path="/dsEmployee/orders" element={<Orders />} />
          <Route path="/dsEmployee/orders/details" element={<OrderDetails />} />
          <Route path="/dsEmployee/orders/create" element={<CreateOrder />} />
          <Route path="/dsEmployee/orders/edit" element={<OrderEdit />} />
          <Route path="/dsEmployee/orders/select-product" element={<SelectProductDictionary />} />
          
          {/* Маршруты для dsDirector (директор) */}
          <Route path="/dsDirector/orders" element={<DirectorOrders />} />
          <Route path="/dsDirector/orders/details" element={<DirectorOrderDetails />} />
          <Route path="/dsDirector/statementDetails" element={<DirectorStatementDetails />} />
          
          {/* Маршруты для underwriter (андеррайтер) */}
          <Route path="/underwriter/statements" element={<UnderwriterStatements />} />
          <Route path="/underwriter/statements/details" element={<UnderwriterStatementDetails />} />
          
          {/* Маршруты для complianceManager (менеджер по соответствию) */}
          <Route path="/complianceManager/statements" element={<ComplianceManagerStatements />} />
          <Route path="/complianceManager/statements/details" element={<ComplianceManagerStatementDetails />} />
          
          {/* Маршруты для actuary (актуарий) */}
          <Route path="/actuary/statements" element={<ActuaryStatements />} />
          <Route path="/actuary/statements/details" element={<ActuaryStatementDetails />} />
          
          {/* Fallback для несуществующих маршрутов */}
          <Route path="*" element={<Navigate to="/dsEmployee/statements" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
