import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import ResturantCard from "./components/ResturantCard";

// const heading = React.createElement(
//   "h1",
//   {
//     id: "heading",
//     xyz: "abc",
//   },
//   "Helloe World"
// );

// const parent = React.createElement(
//   "div",
//   {
//     id: "parent",
//   },
//   [
//     React.createElement(
//       "div",
//       {
//         id: "child1",
//       },
//       [
//         React.createElement("h1", {}, "I am h1 tag"),
//         React.createElement("h2", {}, "I am h2 tag"),
//       ]
//     ),
//     React.createElement(
//       "div",
//       {
//         id: "child2",
//       },
//       [
//         React.createElement("h1", {}, "I am h1 tag"),
//         React.createElement("h2", {}, "I am h2 tag"),
//       ]
//     ),
//   ]
// );
// // const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(parent);

// // const heading = React.createElement("h1", {}, "Namaste React");
// // console.log(heading);

// const Heading = () => <h1>Namaste React by JSX</h1>;

// const HeadingFunction = () => {
//   return (
//     <div>
//       <Heading />
//       <h1>Namaste React By function</h1>
//     </div>
//   );
// };
// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(<HeadingFunction />);

const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Body />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
