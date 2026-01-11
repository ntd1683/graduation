import React, {useEffect} from 'react';
import { useRive, useStateMachineInput } from "@rive-app/react-canvas";
import animationUrl  from './assets/img/letter.riv'
import tem from './assets/img/tem.png'

const InteractiveLetter = () => {
  const { rive, RiveComponent } = useRive({
    src: animationUrl, // 👈 đặt file này trong thư mục public/
    stateMachines: "State Machine 1",
    autoplay: true,
  });

  // Lấy input Boolean tên là "LMB Down"
  const lmbDownInput = useStateMachineInput(rive, "State Machine 1", "LMB Down");

  // Khi click thì toggle true/false để mở/đóng thư
  const handleClick = () => {
    if (lmbDownInput) {
      lmbDownInput.value = !lmbDownInput.value;
    }
  };

  return (
    <div
      onClick={handleClick}
      style={{
        width: "100vw",
        height: "100vh",
        cursor: "pointer",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#fff",
      }}
    >
      <RiveComponent />
    </div>
  );
}


const WhitePage = () => {
    return (
        <div style={{
            backgroundColor: '#fff',
            minHeight: '100%',
            width: '100%',
            margin: 0,
            padding: 0
        }}>
            <InteractiveLetter />
            <img src={tem} alt="Dấu Đỏ" />
        </div>
    );
};

export default WhitePage;