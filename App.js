const heading = React.createElement("h1", {id:"heading"}, "i am praneeth from ganesha team");
// how to do nesting using this create element 
const parent = React.createElement("div",{id:"parent"},[
    React.createElement("div",{id:"child1"},[
        React.createElement("h1",{},"h1 tag"),
        React.createElement("h2",{},"h2 tag")
    ]),
    React.createElement("div",{id:"child2"},[
        React.createElement("h1",{},"h1 tag"),
        React.createElement("h2",{},"h2 tag")
    ]),
])
console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);