import type { StateCreator, StoreMutatorIdentifier } from 'zustand';

type Logger = <
  T,
  Mps extends [StoreMutatorIdentifier, unknown][] = [],
  Mcs extends [StoreMutatorIdentifier, unknown][] = []
>(
  f: StateCreator<T, Mps, Mcs>,
  name?: string
) => StateCreator<T, Mps, Mcs>;

type LoggerImpl = <T>(
  f: StateCreator<T, [], []>,
  name?: string
) => StateCreator<T, [], []>;

const loggerImpl: LoggerImpl = (f, name) => (set, get, store) => {
  const loggedSet: typeof set = (...args) => {
    const prevState = get();
    (set as any)(...args);
    const nextState = get();
    
    console.groupCollapsed(
      `%c[Zustand${name ? ` - ${name}` : ''}] %cState Update`,
      'color: #10b981; font-weight: bold',
      'color: #6366f1; font-weight: bold'
    );
    console.log('%cPrevious State:', 'color: #ef4444; font-weight: bold', prevState);
    console.log('%cAction:', 'color: #f59e0b; font-weight: bold', args[0]);
    console.log('%cNext State:', 'color: #10b981; font-weight: bold', nextState);
    console.log('%cTimestamp:', 'color: #8b5cf6; font-weight: bold', new Date().toLocaleTimeString());
    console.groupEnd();
  };

  store.setState = loggedSet;

  return f(loggedSet, get, store);
};

export const logger = loggerImpl as Logger;
