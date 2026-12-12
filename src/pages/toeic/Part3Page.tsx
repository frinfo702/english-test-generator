import { ListeningTaskBase } from "../../components/question/ListeningTaskBase";

export function Part3Page() {
  return (
    <ListeningTaskBase
      taskId="toeic/part3"
      title="Part 3: Conversations"
      backTo="/toeic"
      readQuestionsAloud
    />
  );
}
