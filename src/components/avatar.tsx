import { Image, ImageProps } from 'react-native';
import clsx from "clsx"

type AvatarProps = ImageProps & {
  size?: "small" | "medium" | "big"
}

export default function Avatar({ size = "small", ...rest }: AvatarProps) {
  return (
    <Image className={clsx('rounded-full', {
      "w-16 h-16": size === "small",
      "w-20 h-21": size === "medium",
      "w-30 h-30": size === "big"
    })} {...rest} />
  );
}
