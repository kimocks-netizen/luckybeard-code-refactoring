interface DeliveryEstimatorProps {
  postcode: string;
  message: string;
  onPostcodeChange: (
    postcode: string
  ) => void;
}

export const DeliveryEstimator = ({
  postcode,
  message,
  onPostcodeChange
}: DeliveryEstimatorProps) => {
  return (
    <div style={{ marginTop: 24 }}>
      <label>
        Check delivery

        <input
          value={postcode}
          onChange={(event) =>
            onPostcodeChange(
              event.target.value
            )
          }
          placeholder="Postcode"
        />
      </label>

      <p>{message}</p>
    </div>
  );
};