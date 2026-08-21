import styled from 'styled-components';

export const CursorDot = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 14px;
  height: 14px;
  background-color: #000;
  border-radius: 50%;
  pointer-events: none;
  z-index: 99999;
  transform: translate3d(-100px, -100px, 0);
  opacity: 0;
  transition: opacity 0.25s ease;
  will-change: transform;

  @media (pointer: coarse) {
    display: none;
  }
`;
