export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <div style={styles.brand}>Mini Project 3</div>
        <div style={styles.links}>
          <span style={styles.link}>Weather App</span>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 10,
    borderBottom: "1px solid #0255a8ff",
    background: "white",
  },
  inner: {
    maxWidth: 900,
    margin: "0 auto",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  brand: { fontWeight: 800 },
  links: { display: "flex", gap: 12 },
  link: { color: "#b40505ff", fontSize: 14 },
};
