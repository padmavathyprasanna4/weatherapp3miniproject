import Navbar from "./components/Navbar";
import WeatherInformation from "./components/WeatherInformation";

export default function App() {
  return (
    <div style={styles.page}>
      <Navbar />
      <main style={styles.main}>
        <WeatherInformation />
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#5a6c7fff" },
  main: { padding: "0 16px 24px" },
};
