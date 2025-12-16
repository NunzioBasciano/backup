import { LABELS, USER_META_KEY } from "@/constants";
import { getUserTextMeta } from "@/helpers";
import { UsePostMetaUser } from "@/hooks";
import { TailwindProps, UserMetaProps, UsersProps } from "@/types";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

export interface FontSizeFormProps extends TailwindProps {
  user: UsersProps;
  metadata: UserMetaProps[];
  refetchMetadata: () => void;
}

export const FontSizeForm = ({
  className,
  user,
  metadata,
  refetchMetadata,
}: FontSizeFormProps) => {
  const metaText = getUserTextMeta(metadata);

  const [value, setValue] = useState(metaText?.meta_value.toString());

  const { postMeta, isSuccess, isError } = UsePostMetaUser();

  useUpdateEffect(() => {
    postMeta({
      userID: user.id,
      metaKey: USER_META_KEY.TEXT,
      metaValue: value ?? "10",
    });
  }, [value]);

  useUpdateEffect(() => {
    if (isSuccess) {
      refetchMetadata();
      // toast.success(<SuccessAlert />);
    }
  }, [isSuccess]);

  useUpdateEffect(() => {
    if (isError) {
      // toast.error(<ErrorAlert />);
    }
  }, [isError]);

  return metaText ? (
    <>
      <div className={"text-2xs text-grey-dark uppercase mb-2.5 " + className}>
        {LABELS.testo}
      </div>
      <RadioGroup.Root
        value={value}
        onValueChange={(value) => setValue(value)}
        className="w-full flex items-center space-x-2"
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <RadioGroup.Item className="RadioGroupItem group" value="5">
            <div className="w-7 h-7 flex items-center justify-center border-[1px] border-grey-blue bg-white rounded group-data-[state=checked]:bg-red group-data-[state=checked]:border-red group-data-[state=checked]:text-white font-medium text-xs ">
              A
            </div>
          </RadioGroup.Item>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <RadioGroup.Item className="RadioGroupItem group" value="10">
            <div className="w-7 h-7 flex items-center justify-center border-[1px] border-grey-blue bg-white rounded group-data-[state=checked]:bg-red group-data-[state=checked]:border-red group-data-[state=checked]:text-white font-medium text-sm ">
              A
            </div>
          </RadioGroup.Item>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <RadioGroup.Item className="RadioGroupItem group" value="15">
            <div className="w-7 h-7 flex items-center justify-center border-[1px] border-grey-blue bg-white rounded group-data-[state=checked]:bg-red group-data-[state=checked]:border-red group-data-[state=checked]:text-white font-medium text-base ">
              A
            </div>
          </RadioGroup.Item>
        </div>
      </RadioGroup.Root>
    </>
  ) : null;
};
