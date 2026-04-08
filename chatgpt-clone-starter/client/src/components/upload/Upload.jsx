import { useRef } from "react";

const Upload = ({ setImg }) => {
  const inputRef = useRef();

  const handleClick = () => {
    inputRef.current.click();
  };

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImg((prev) => ({
        ...prev,
        isLoading: true,
        aiData: {
          inlineData: {
            data: reader.result.split(",")[1],
            mimeType: file.type,
          },
        },
      }));
    };

    reader.readAsDataURL(file);
  };

  return (
    <>
      <input
        type="file"
        hidden
        ref={inputRef}
        onChange={handleChange}
      />
      <label onClick={handleClick}>
        <img src="/attachment.png" alt="" />
      </label>
    </>
  );
};

export default Upload;