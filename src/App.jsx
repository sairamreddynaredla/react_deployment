import React from "react";
import { Messages } from "./components/Messages";
import { MediaFiles } from "./components/Media";

const App = () => {
  return (
    <div>
      <p>APPcomponents</p>
      <Messages />
      <MediaFiles />
    </div>
  );
};

export default App;

export class Helloworld extends React.Component {
  render() {
    return (
      <div>
        <p>Helloworld</p>
      </div>
    );
  }
}
