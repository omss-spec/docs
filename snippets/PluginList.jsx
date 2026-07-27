
export function PluginList({ plugins }) {
  const [nameQuery, setNameQuery] = useState('');
  const [descQuery, setDescQuery] = useState('');

  const filtered = plugins.filter(
    (plugin) =>
      plugin.name.toLowerCase().includes(nameQuery.toLowerCase()) &&
      plugin.description.toLowerCase().includes(descQuery.toLowerCase())
  );

  return (
    <div>
      <div
        style={{
          display: 'flex',
          gap: '1rem',
          marginBottom: '1rem',
        }}
      >
        <input
          placeholder="Search by name..."
          value={nameQuery}
          onChange={(e) => setNameQuery(e.target.value)}
          style={{
            padding: '0.5rem',
            flex: 1,
            borderRadius: '6px',
            border: '1px solid #ccc',
          }}
        />

        <input
          placeholder="Search by description..."
          value={descQuery}
          onChange={(e) => setDescQuery(e.target.value)}
          style={{
            padding: '0.5rem',
            flex: 1,
            borderRadius: '6px',
            border: '1px solid #ccc',
          }}
        />
      </div>

      {filtered.length > 0 ? (
        <CardGroup cols={2}>
          {filtered.map((plugin) => (
            <Card
              key={plugin.name}
              title={plugin.name}
              href={plugin.link}
              cta={plugin.link}
              horizontal
            >
              {plugin.description}
            </Card>
          ))}
        </CardGroup>
      ) : (
        <p>No plugins found.</p>
      )}
    </div>
  );
}