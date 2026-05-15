import { useState, type CSSProperties } from "react";
import style from "./Loader.module.css";
import { ClipLoader } from "react-spinners";

const override: CSSProperties = {
  display: "block",
  margin: "0 auto",
};

export default function Loader() {

  return (
    <div className={style.backdrop}>
      <ClipLoader
        color='#ffffff'
        cssOverride={override}
        size={80}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
}