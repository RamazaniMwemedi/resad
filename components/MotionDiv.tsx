"use client";
import React from "react";
import { motion } from "framer-motion";

type MotionProps = React.ComponentProps<typeof motion.div> & {
  children?: React.ReactNode;
};

export default function MotionDiv(props: MotionProps) {
  const { children, ...rest } = props;
  return <motion.div {...(rest as any)}>{children}</motion.div>;
}
