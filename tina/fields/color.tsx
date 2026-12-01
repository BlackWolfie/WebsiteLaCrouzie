import * as React from "react";
import { wrapFieldsWithMeta, type TinaField } from "tinacms";

export const colorOptions = [
  "blue",
  "teal",
  "green",
  "yellow",
  "orange",
  "red",
  "pink",
  "purple",
  "white",
  "black"
];

const ColorPicker = wrapFieldsWithMeta(({ input }) => {
  const inputClasses = {
    blue: "bg-blue-500 border-blue-600",
    teal: "bg-teal-500 border-teal-600",
    green: "bg-green-500 border-green-600",
    yellow: "bg-yellow-500 border-yellow-600",
    orange: "bg-orange-500 border-orange-600",
    red: "bg-red-500 border-red-600",
    pink: "bg-pink-500 border-pink-600",
    purple: "bg-purple-500 border-purple-600",
    white: "bg-white border-gray-150",
    black: "bg-black border-white"
  };

  return (
    <>
      <input type="text" id={input.name} className="hidden" {...input} />
      <div className="flex flex-wrap gap-2">
        {colorOptions.map((color) => {
          return (
            <button
              className={`w-9 h-9 rounded-full shadow border ${
                inputClasses[color]
              } ${
                input.value === color
                  ? "ring-[3px] ring-offset-2 ring-blue-400"
                  : ""
              }`}
              onClick={() => {
                input.onChange(color);
              }}
            ></button>
          );
        })}
      </div>
    </>
  );
});

// Tina passes the form context at runtime, but omits it from the schema callback type.
type StringField = Exclude<Extract<TinaField, { type: "string" }>, { list: true }>;
type StringFieldComponent = Exclude<NonNullable<StringField["ui"]>["component"], string>;
export const ColorPickerInput = ColorPicker as unknown as StringFieldComponent;
