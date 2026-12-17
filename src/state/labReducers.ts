export interface CounterState {
  count: number;
}

export type CounterAction =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'RESET' };

export function counterReducer(state: CounterState = { count: 0 }, action: CounterAction): CounterState {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: Math.max(0, state.count - 1) };
    case 'RESET':
      return { count: 0 };
    default:
      return state;
  }
}

export interface AuthState {
  user: string | null;
  role: 'STUDENT' | 'ADMIN' | null;
  loading: boolean;
  error: string | null;
}

export type AuthAction =
  | { type: 'LOGIN_REQUEST' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: string; role: 'STUDENT' | 'ADMIN' } }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' };

export const INITIAL_AUTH_STATE: AuthState = {
  user: null,
  role: null,
  loading: false,
  error: null
};

export function authReducer(state: AuthState = INITIAL_AUTH_STATE, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_REQUEST':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        user: action.payload.user,
        role: action.payload.role,
        loading: false,
        error: null
      };
    case 'LOGIN_FAILURE':
      return { user: null, role: null, loading: false, error: action.payload };
    case 'LOGOUT':
      return { ...INITIAL_AUTH_STATE };
    default:
      return state;
  }
}
