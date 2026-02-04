export function reducer(state, action) {
  const { type, payload } = action;

  if (type === "AddLike") {
    return state.map(item =>
      item.id === payload ? { ...item, likes: item.likes + 1 } : item
    );
  }

  if (type === "DisLike") {
    return state.map(item =>
      item.id === payload ? { ...item, disLikes: item.disLikes + 1 } : item
    );
  }

  if (type === "Delete") {
    return state.filter(item => item.id !== payload);
  }

  return state;
}