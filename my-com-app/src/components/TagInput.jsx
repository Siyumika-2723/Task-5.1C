import React, { useState } from "react";
import { Form, Label } from "semantic-ui-react";

const TagInput = ({ tags, setTags }) => {
  const [input, setInput] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && input.trim() !== "" && tags.length < 3) {
       e.preventDefault();
       setTags([...tags, input.trim()]);
       setInput("");
    }
  };


  return (
    <Form.Field>
      <label>Tags (max 3)</label>
      <Form.Input
        fluid
        placeholder="Add tags (press Enter)..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div>
        {tags.map((tag, index) => (
          <Label key={index} color="blue" style={{ marginTop: "5px" }}>
            {tag}
          </Label>
        ))}
      </div>
    </Form.Field>
  );
};

export default TagInput;
