import Header from "./Header";

function HomePage() {
  return (
    <>
  <Header/>
    <div id="box">
      <h2>Welcome Home!</h2>
      <p>This content appears inside the Layout's Outlet.</p>
    </div>
    
    </>
  );
}

export default HomePage