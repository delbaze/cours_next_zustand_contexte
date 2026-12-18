function withBorder(Composant: React.ComponentType<{ nom: string }>) {
  return function ComposantAvecBordure(props: { nom: string }) {
    return (
      <div style={{ border: "2px solid red", padding: 8 }}>
        <Composant {...props} />
      </div>
    );
  };
}

export default withBorder