// Reminder shown only while running "npm run dev", never on the live site
export default function Todo({ children }) {
  return import.meta.env.DEV ? <p className="todo">To add: {children}</p> : null;
}
