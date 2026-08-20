import { cva, type VariantProps } from "class-variance-authority";
import Icon from "./icon";
import Skeleton from "./skeleton";
import SpinnerIcon from "../assets/icons/spinner.svg?react";




export const buttonIconVariants = cva("group inline-flex items-center justify-center cursor-pointer transition",{
    variants: {
        variant: {
            none:"" ,
            primary: "bg-green-base hover:bg-green-dark",
            secondary: "bg-grey-200 hover:bg-pink-base",
            tertiary: "bg-transparent hover:bg-grey-200"
        },
        size:{
            sm: "w-6 h-6 p-1 rounded"
        },
        disabled: {
            true: "opacity-50 pointer-events-none"
        }
    },
    defaultVariants: {
        variant: "primary",
        size: "sm",
        disabled: false
    }
})



export const buttonIconIconVariants = cva("transition",{
    variants: {
        variant: {
            none:"" ,
            primary: "fill-white",
            secondary: "fill-pink-base group-hover:fill-white",
            tertiary: "fill-grey-300 group-hover:fill-grey-400"
        },
        size: {
            sm: "w-4 h-4"
        }
    },
    defaultVariants: {
        variant: "primary",
        size: "sm"
    }
})

interface ButtonIconProps extends VariantProps<typeof buttonIconVariants>, Omit<React.ComponentProps<"button">, "size" | "disabled">{
    icon: React.ComponentProps<typeof Icon>["svg"];
    loading?: boolean;
    handling?: boolean;
    }

export default function ButtonIcon({
    variant,
    size,
    disabled,
    className,
    icon,
    loading,
    handling,
    ...props
}:ButtonIconProps){

    if (loading){
        return <Skeleton
        rounded="sm"
        className={buttonIconVariants({
            variant: "none" ,
            size,
            className
        })}/>
    }
    return <button className={buttonIconVariants({variant , size, disabled: disabled || handling, className})}
    {...props}>
        <Icon
        svg={handling ? SpinnerIcon : icon}
        animate={handling}
        className={buttonIconIconVariants({variant, size})}/>
    </button>
}