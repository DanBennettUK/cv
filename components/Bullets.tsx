export default function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item}>
          {item
            .split(/\*\*(.+?)\*\*/g)
            .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
        </li>
      ))}
    </ul>
  );
}
