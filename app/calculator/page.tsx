import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Form from "next/form";

const GenderOptions = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
];

const ActivityLevelOptions = [
  { value: "sedentary", label: "Sedentary" },
  {
    value: "light",
    label: "Lightly Active (1-3 days/week)",
  },
  {
    value: "moderate",
    label: "Moderately Active (3-5 days/week)",
  },
  {
    value: "very",
    label: "Very Active (6-7 days/week)",
  },
  {
    value: "extra",
    label: "Extra Active (physical job + intense exercise)",
  },
];

// Cream fill on the green page, no border; a soft cream ring only on keyboard focus.
const fieldClass =
  "h-10 rounded-lg border-0 bg-[#F8F5EF] px-3 text-base text-[#254F3D] shadow-sm focus-visible:ring-3 focus-visible:ring-[#E0DCD4]/60";

const inputClass = `${fieldClass} w-90 placeholder:text-[#254F3D]/60`;

const selectTriggerClass = `${fieldClass} w-90 data-placeholder:text-[#254F3D]/60 data-[size=default]:h-10 [&_svg]:text-[#254F3D]/70`;

export default function Calculator() {
  return (
    <main className="relative flex min-h-screen flex-col items-center px-6 pt-16 pb-16 md:pt-24">
      <Form action="/results" className="flex flex-col items-center">
        <h1 className="pb-1">Age</h1>
        <Input
          className={inputClass}
          type="number"
          name="age"
          min={1}
          max={120}
          required
          placeholder="Enter your age"
        />
        <h1 className="pb-1 pt-1">Weight (kg)</h1>
        <Input
          className={inputClass}
          type="number"
          name="weight"
          min={1}
          step="any"
          required
          placeholder="Enter your weight"
        />
        <h1 className="pb-1 pt-1">Height (cm)</h1>
        <Input
          className={inputClass}
          type="number"
          name="height"
          min={1}
          step="any"
          required
          placeholder="Enter your height"
        />
        <h1 className="pb-1 pt-1">Gender</h1>
        <Select name="gender" required items={GenderOptions}>
          <SelectTrigger className={selectTriggerClass}>
            <SelectValue placeholder="Select your gender" />
          </SelectTrigger>
          <SelectContent>
            {GenderOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <h1 className="pb-1 pt-1">Activity Level</h1>
        <Select name="activity" required items={ActivityLevelOptions}>
          <SelectTrigger className={selectTriggerClass}>
            <SelectValue placeholder="Select your activity level" />
          </SelectTrigger>
          <SelectContent>
            {ActivityLevelOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          className="mt-20 rounded-xl bg-[#E5A65A] hover:bg-[#EDBB80] transition-colors px-4 py-2 text-[#302619] max-w-[calc(100%-3rem)] md:h-20 md:text-2xl h-16 w-lg text-xl"
          type="submit"
        >
          Calculate
        </Button>
      </Form>
    </main>
  );
}
