import React, { useState } from "react";
import { Container, Form, Radio, Segment, Header } from "semantic-ui-react";
import QuestionForm from "./QuestionForm";
import ArticleForm from "./ArticleForm";

const PostPage = () => {
  const [postType, setPostType] = useState("question");

  return (
    <Container style={{ marginTop: "2em" }}>
      <Header as="h2">New Post</Header>
      
      <Form>
        <Form.Field>
          <label>Select Post Type:</label>
          <Radio
            label="Question"
            name="postType"
            value="question"
            checked={postType === "question"}
            onChange={() => setPostType("question")}
          />
          <Radio
            style={{ marginLeft: "1em" }}
            label="Article"
            name="postType"
            value="article"
            checked={postType === "article"}
            onChange={() => setPostType("article")}
          />
        </Form.Field>
      </Form>

      <Segment>
        {postType === "question" ? <QuestionForm /> : <ArticleForm />}
      </Segment>
    </Container>
  );
};

export default PostPage;
