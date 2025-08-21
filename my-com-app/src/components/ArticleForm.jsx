import React, { useState } from "react";
import { Form, Button, TextArea, Message } from "semantic-ui-react";
import TagInput from "./TagInput";

const ArticleForm = () => {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [text, setText] = useState("");
  const [tags, setTags] = useState([]);
  const [errors, setErrors] = useState([]);

  const validateForm = () => {
    const newErrors = [];

    if (!title.trim()) newErrors.push("Title is required.");
    if (!abstract.trim()) newErrors.push("Abstract is required.");
    if (!text.trim()) newErrors.push("Article text is required.");
    if (tags.length === 0) newErrors.push("At least 1 tag is required.");
    if (tags.length > 3) newErrors.push("Maximum 3 tags allowed.");

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log({ title, abstract, text, tags });
      alert("✅ Article submitted successfully (not saved to DB yet).");
    }
  };

  return (
    <Form onSubmit={handleSubmit} error={errors.length > 0}>
      <Form.Input
        fluid
        label="Title"
        placeholder="Enter a descriptive title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Form.Field
        fluid
        control={TextArea}
        label="Abstract"
        placeholder="Write a 1 paragraph abstract..."
        value={abstract}
        onChange={(e) => setAbstract(e.target.value)}
      />

      <Form.Field
        fluid
        control={TextArea}
        label="Article Text"
        placeholder="Write your article here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <TagInput tags={tags} setTags={setTags} />

      {errors.length > 0 && (
        <Message error header="Please fix the following:" list={errors} />
      )}

      <Button type="submit" primary>
        Post
      </Button>
    </Form>
  );
};

export default ArticleForm;

