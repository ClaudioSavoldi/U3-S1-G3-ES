import MyNavComponent from "./components/MyNavComponent";
import MyFooterComponent from "./components/MyFooterComponent";
import WelcomeComponent from "./components/MyAlertComponent";
// import AllTheBooks from "./components/AlltheBooks";
import fantasy from "./data/fantasy.json";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  return (
    <>
      <MyNavComponent />
      <WelcomeComponent />
      {/* <AllTheBooks /> */}
      <BookList books={fantasy} />
      <MyFooterComponent />
    </>
  );
}

export default App;
