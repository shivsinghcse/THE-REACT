// creating heading element using React
const heading = React.createElement('h1', {}, 'Hello World using React')

// creating the root element using ReactDOM
const root = ReactDOM.createRoot(document.getElementById('root'));

// rendering the heading element to the root
root.render(heading)
