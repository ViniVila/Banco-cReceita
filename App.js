// ===============================================
// SENAI BANK - MOVIMENTAÇÕES DINÂMICAS
// Objetivo:
// - Cadastrar receitas e despesas.
// - Atualizar automaticamente o saldo da tela inicial.
// - Atualizar automaticamente totais de entradas e saídas.
// - Mostrar todas as movimentações no extrato.
// ===============================================

import { useMemo, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import MovementFormScreen from "./src/screens/MovementFormScreen";
import StatementScreen from "./src/screens/StatementScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  // Lista única de movimentações do aplicativo.
  // Começa vazia: nenhum valor é fixo.
  const [movements, setMovements] = useState([]);

  // Soma receitas e subtrai despesas sempre que movements mudar.
  const saldo = useMemo(() => {
    return movements.reduce((total, item) => {
      if (item.tipo === "receita") {
        return total + item.valor;
      }

      return total - item.valor;
    }, 0);
  }, [movements]);

  // Soma apenas as receitas.
  const entradas = useMemo(() => {
    return movements
      .filter((item) => item.tipo === "receita")
      .reduce((total, item) => total + item.valor, 0);
  }, [movements]);

  // Soma apenas as despesas.
  const saidas = useMemo(() => {
    return movements
      .filter((item) => item.tipo === "despesa")
      .reduce((total, item) => total + item.valor, 0);
  }, [movements]);

  // Recebe uma movimentação vinda do formulário e
  // adiciona no início da lista.
  function addMovement(movement) {
    const novaMovimentacao = {
      id: Date.now().toString(),
      descricao: movement.descricao.trim(),
      valor: Number(movement.valor),
      tipo: movement.tipo,
      data: new Date().toISOString(),
    };

    setMovements((listaAtual) => [
      novaMovimentacao,
      ...listaAtual,
    ]);
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">

        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Dashboard"
          options={{
            title: "Minha Conta",
            headerBackVisible: false,
          }}
        >
          {(props) => (
            <DashboardScreen
              {...props}
              saldo={saldo}
              entradas={entradas}
              saidas={saidas}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Movimentacao"
          options={{ title: "Nova movimentação" }}
        >
          {(props) => (
            <MovementFormScreen
              {...props}
              addMovement={addMovement}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Extrato"
          options={{ title: "Extrato" }}
        >
          {(props) => (
            <StatementScreen
              {...props}
              movements={movements}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
