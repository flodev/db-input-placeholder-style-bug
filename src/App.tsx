import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { DBInput } from "@db-ux/react-core-components";

type FormValues = {
  rhfTime: string;
};

export function App() {
  const initialTime = useMemo(() => "08:00:00", []);

  const { register, watch, setValue, reset } = useForm<FormValues>({
    defaultValues: {
      rhfTime: initialTime,
    },
  });

  const rhfTime = watch("rhfTime");

  return (
    <main className="app">
      <h1>DBInput + RHF style reproduction</h1>
      <div style={{ marginBottom: "1rem" }}>
        <p>
          Compare the field styles below. Both inputs display a value, but one
          is driven by React Hook Form via register and one is controlled via
          value prop.
        </p>
      </div>

      <div className="grid">
        <DBInput
          type="time"
          step="1"
          label="RHF register"
          placeholder=" "
          {...register("rhfTime")}
          data-testid="rhf-input"
        />

        <DBInput
          type="time"
          step="1"
          label="Controlled value prop"
          placeholder=" "
          value={initialTime}
          readOnly
          data-testid="controlled-input"
        />
      </div>

      <p>
        RHF watched value: <code>{rhfTime || "(empty)"}</code>
      </p>

      <div className="controls">
        <button
          type="button"
          onClick={() =>
            setValue("rhfTime", "09:15:00", {
              shouldDirty: true,
              shouldTouch: true,
            })
          }
        >
          setValue 09:15:00
        </button>

        <button
          type="button"
          onClick={() =>
            setValue("rhfTime", "", { shouldDirty: true, shouldTouch: true })
          }
        >
          setValue empty
        </button>

        <button type="button" onClick={() => reset({ rhfTime: initialTime })}>
          reset default
        </button>
      </div>
    </main>
  );
}
