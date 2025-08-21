import React, { useState } from "react";
import { Form, Button, TextArea, Message } from "semantic-ui-react";
import TagInput from "./TagInput";

const QuestionForm = () => {
  const [title, setTitle] = useState("");
  const [problem, setProblem] = useState("");
  const [tags, setTags] = useState([]);
  const [errors, setErrors] = useState([]);

  const validateForm = () => {
    const newErrors = [];

    if (!title.trim()) newErrors.push("Title is required.");
    if (!problem.trim()) newErrors.push("Problem description is required.");
    if (tags.length === 0) newErrors.push("At least 1 tag is required.");
    if (tags.length > 3) newErrors.push("Maximum 3 tags allowed.");

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      console.log({ title, problem, tags });
      alert("✅ Question submitted successfully (not saved to DB yet).");
    }
  };

  return (
    <Form onSubmit={handleSubmit} error={errors.length > 0}>
      <Form.Input
        fluid
        label="Title"
        placeholder="Insert your question with how, what, why..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <Form.Field
        fluid
        control={TextArea}
        label="Describe your problem"
        placeholder="Explain your issue in detail..."
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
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

export default QuestionForm;

