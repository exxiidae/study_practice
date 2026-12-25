import { useEffect } from 'react';
import { View, Text, Button, Pressable, StyleSheet } from 'react-native';
import { createStore } from 'redux';
import { Provider, useDispatch, useSelector } from 'react-redux';

const ANIMALS = ['🐺', '🦊', '🐗', '🐼'];
const initial = { playing: false, score: 0, misses: 0, time: 0, animal: null };

function reducer(state = initial, action) {
  if (action.type === 'START') return { ...initial, playing: true };
  if (!state.playing) return state;
  const miss = () => ({ misses: state.misses + 1, playing: state.misses + 1 < 4 });
  switch (action.type) {
    case 'TICK': {
      // животное, которое не успели нажать (кроме панды), считается промахом
      const escaped = state.animal && state.animal.icon !== '🐼';
      return {
        ...state,
        ...(escaped ? miss() : {}),
        time: state.time + 1,
        animal: action.animal,
      };
    }
    case 'HIT':
      if (!state.animal) return state;
      if (state.animal.icon === '🐼') return { ...state, playing: false };
      return { ...state, score: state.score + 1, animal: null };
    case 'MISS':
      return { ...state, ...miss() };
    default:
      return state;
  }
}

const store = createStore(reducer);
const random = (max) => Math.floor(Math.random() * max);

function Game() {
  const dispatch = useDispatch();
  const { playing, score, misses, time, animal } = useSelector((s) => s);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => dispatch({
      type: 'TICK',
      animal: {
        icon: ANIMALS[random(ANIMALS.length)],
        top: `${random(80)}%`,
        left: `${random(80)}%`,
      },
    }), 1000);
    return () => clearInterval(id);
  }, [playing, dispatch]);

  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Не трогай панду!</Text>
      <Text style={styles.text}>Очки: {score}  Промахи: {misses}/4  Время: {time}</Text>
      <Pressable style={styles.field} onPress={() => dispatch({ type: 'MISS' })}>
        {playing && animal && (
          <Pressable
            style={{ position: 'absolute', top: animal.top, left: animal.left }}
            onPress={() => dispatch({ type: 'HIT' })}>
            <Text style={styles.animal}>{animal.icon}</Text>
          </Pressable>
        )}
      </Pressable>
      {!playing && (
        <Button title={time ? 'Игра окончена. Ещё раз' : 'Старт'}
          onPress={() => dispatch({ type: 'START' })} />
      )}
    </View>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <Game />
    </Provider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 24, paddingTop: 60 },
  text: { fontSize: 18, textAlign: 'center' },
  field: { flex: 1, marginVertical: 16, backgroundColor: '#dcefd5' },
  animal: { fontSize: 48 },
});
