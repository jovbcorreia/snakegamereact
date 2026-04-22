# Snake Game — React

A React rebuild of the classic Snake game. Built with React 19 using a component-based architecture and CSS Grid for the game board.

## Features

- **React 19** — Game logic managed with `useState`, `useEffect`, and `useRef`
- **CSS Grid board** — 20×20 grid rendered entirely with React state
- **3 screens** — Start screen, game screen, and game over screen as separate components
- **Score tracking** — Live score increments on each food eaten
- **Collision detection** — Wall and self-collision detection ends the game
- **Keyboard controls** — Arrow keys to change direction (no reverse allowed)

## Tech Stack

| | |
|---|---|
| Framework | React 19 |
| Bootstrapped | Create React App |
| Language | JavaScript |

## Project Structure

```
src/
├── App.js                  # Root component, manages screen state
├── components/
│   ├── MainPage.js         # Start screen
│   ├── GamePage.js         # Game board, snake logic, food, score
│   └── GameOverPage.js     # Game over screen with final score
└── index.js
```

## Setup

### 1. Clone the repo

```bash
git clone git@github.com:jovbcorreia/snakegamereact.git
cd snakegamereact
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run

```bash
npm start
```

Open `http://localhost:3000` in your browser.

## How to Play

- Press **Start** on the main screen
- Use **arrow keys** to control the snake
- Eat the red food squares to grow and score points
- Avoid hitting the walls or your own body
- On game over, your final score is displayed with an option to restart

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
