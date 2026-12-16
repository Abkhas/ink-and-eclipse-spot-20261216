// A stack of bound charts beside the star jars.
export function paintBooksStack(ctx) {
  const books = [['#a33b2e', 34], ['#2e6e6a', 30], ['#b08a4a', 26]];
  books.forEach(([c, w], i) => {
    ctx.fillStyle = c; ctx.fillRect(196 - w / 2, 428 - i * 9, w, 8);
    ctx.fillStyle = 'rgba(240,217,154,0.8)'; ctx.fillRect(196 - w / 2, 428 - i * 9, w, 2);
  });
}
