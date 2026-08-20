import { cva, type  VariantProps } from "class-variance-authority";
import type React from "react";
import Icon from "./icon";
import Text from "./text";
import SpinnerIcon from "../assets/icons/spinner.svg?react";



export const buttonVariants = cva(`
    flex items-center justify-center cursor-pointer
    transition rounded-lg group gap-2
    `,{
        variants: {
            variant: {
                primary: "bg-grey-200 hover:bg-pink-light"
            },
            size: {
                md: "h-14 py-4 px-5"
           },
           disabled:{
            true: "opacity-50 pointer-events-none"
           }
        },
        defaultVariants:{
            variant: "primary",
            size: "md",
            disabled: false
        }
    });


export const buttonIconVariants = cva("transition",{
    variants:{
        variant:{
            primary: "fill-pink-base"
        },
        size:{
            md: "w-5 h-5"
        }
    },
    defaultVariants:{
        variant: "primary",
        size: "md"
    }
})




export const buttonTextVariants  =  cva("transition",{
    variants:{
        variant:{
            primary: "text-gray-400"
    },
    },
    defaultVariants:{
        variant: "primary"
    }
})

interface ButtonProps
    extends Omit<React.ComponentProps<"button">, "size" | "disabled">,
      VariantProps<typeof buttonVariants>{
        icon?: React.ComponentProps<typeof Icon>["svg"]
        handling?: boolean
      }


export default function Button({
    variant,
    size,
    disabled,
    className,
    children,
    handling,
    icon: IconComponent,
    ...props
}:ButtonProps){
    return <button className={buttonVariants({variant, size ,disabled: disabled || handling,
    className,})}{...props}>
    {handling ? (
        <Icon
        svg={SpinnerIcon}
        animate
        className={buttonIconVariants({variant, size})}
        />
    ) : IconComponent && (
        <Icon
        svg={IconComponent}
        className={buttonIconVariants({variant, size})}
        />
        )}
    <Text variant="body-md-bold" className={buttonTextVariants({variant})}>
        {children}
    </Text>
    </button>
}