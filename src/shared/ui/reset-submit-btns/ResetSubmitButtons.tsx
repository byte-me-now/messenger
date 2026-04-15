interface ResetSubmitButtonsProps {
  onCloseAction: () => void;
  onCloseText: string;
  onSubmitText?: string;
}

const ResetSubmitButtons = (props: ResetSubmitButtonsProps) => {
  return (
    <>
      <button
        className={
          "absolute top-0 left-2 font-semibold text-white cursor-pointer"
        }
        type={"reset"}
        onClick={props.onCloseAction}
      >
        {props.onCloseText}
      </button>

      <button
        className={
          "absolute top-0 right-2 font-semibold text-white cursor-pointer"
        }
        type={"submit"}
      >
        {props.onSubmitText}
      </button>
    </>
  );
};

export default ResetSubmitButtons;
