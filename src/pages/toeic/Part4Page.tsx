import { ListeningTaskBase } from "../../components/question/ListeningTaskBase";

export function Part4Page() {
  return (
    <ListeningTaskBase
      taskId="toeic/part4"
      title="Part 4: Talks"
      backTo="/toeic"
      readQuestionsAloud
    />
  );
}
