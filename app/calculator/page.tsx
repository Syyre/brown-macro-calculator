import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const GenderOptions = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
];

const ActivityLevelOptions = [
  { value: "Sedentary", label: "Sedentary" },
  {
    value: "Lightly Active (1-3 days/week)",
    label: "Lightly Active (1-3 days/week)",
  },
  {
    value: "Moderately Active (3-5 days/week)",
    label: "Moderately Active (3-5 days/week)",
  },
  {
    value: "Very Active (6-7 days/week)",
    label: "Very Active (6-7 days/week)",
  },
  {
    value: "Extra Active (physical job + intense exercise)",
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
      <h1 className="pb-1">Age</h1>
      <Input
        className={inputClass}
        type="number"
        placeholder="Enter your age"
      />
      <h1 className="pb-1 pt-1">Weight (kg)</h1>
      <Input
        className={inputClass}
        type="number"
        placeholder="Enter your weight"
      />
      <h1 className="pb-1 pt-1">Height (cm)</h1>
      <Input
        className={inputClass}
        type="number"
        placeholder="Enter your height"
      />
      <h1 className="pb-1 pt-1">Gender</h1>
      <Select>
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
      <Select>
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
        nativeButton={false}
        render={<Link href="/results" />}
      >
        Calculate
      </Button>
    </main>
  );
}
