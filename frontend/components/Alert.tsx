type Props = {
  type: 'success' | 'error';
  message: string;
};

export default function Alert({ type, message }: Props) {
  return <div className={`alert ${type}`}>{message}</div>;
}
