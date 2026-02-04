import { CircleX, Users } from "lucide-react";
import { Speaker } from "../types/speaker";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState } from "react";
import Image from "next/image";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activeSpeaker?: Speaker | null;
}

interface TreeNode {
  type?: string;
  parent?: TreeNode;
}

export default function ModalSpeaker({
  isOpen,
  activeSpeaker,
  onClose,
}: Props) {
  const [errorImage, setErrorImage] = useState(false);
  const getListDepth = (node: TreeNode): number => {
    let depth = 0;
    let parent = node.parent;
    while (parent) {
      if (parent.type === "list") depth++;
      parent = parent.parent;
    }
    return depth;
  };

  return (
    <div
      className={`w-dvw h-dvh fixed left-0 top-0 z-80 backdrop-blur-md bg-gray-400/50 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="absolute h-[90%] xl:h-auto overflow-y-auto left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full lg:w-auto xl:w-auto rounded-2xl bg-white p-5 [&::-webkit-scrollbar]:w-2
  [&::-webkit-scrollbar-track]:bg-gray-200
  [&::-webkit-scrollbar-thumb]:bg-[#0A4EC4]
  dark:[&::-webkit-scrollbar-track]:bg-[#1E1E1E]
  dark:[&::-webkit-scrollbar-thumb]:bg-[#0A4EC4]"
      >
        <CircleX
          onClick={onClose}
          className="absolute right-4 top-3 z-55 text-[#009cde]/50 hover:text-[#009cde] cursor-pointer bg-white rounded-full lg:bg-transparent"
          size={30}
        />
        <div className="flex flex-col xl:flex-row justify-center items-center">
          <div className="relative w-full md:h-[400px] xl:w-1/2 overflow-hidden rounded-xl aspect-square bg-gradient-to-br from-[#009cde]/20 to-[#009cde]/5 border border-[#009cde]/20">
            <div className="absolute inset-0 bg-[#009cde]/0 group-hover:bg-[#009cde]/10 transition-colors duration-300"></div>
            <div className="h-full md:h-[400px] flex items-center justify-center">
              {!errorImage && activeSpeaker ? (
                <Image
                  src={activeSpeaker.img}
                  alt={activeSpeaker.name}
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                  onError={() => setErrorImage(true)}
                  unoptimized
                />
              ) : (
                <Users size={80} className="text-[#009cde]/30" />
              )}
            </div>
          </div>
          <div className="w-full xl:w-1/2 mx-0 px-5 py-5 md:mx-8">
            <h1 className="text-[#111010] font-bold text-3xl lg:text-3xl xl:text-3xl mb-2 font-heading">
              {activeSpeaker?.name}
            </h1>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ ...props }) => (
                  <p
                    className="my-2 font-bronmy font-normal text-[#111010]"
                    {...props}
                  />
                ),
                ul: ({ ...props }) => (
                  <ul className="ml-6 list-disc" {...props} />
                ),
                ol: ({ ...props }) => (
                  <ol className="ml-6 list-decimal" {...props} />
                ),
                li: ({ node, children, ...props }) => {
                  if (node) {
                    const depth = getListDepth(node);
                    const indent = depth > 0 ? `ml-${depth * 4}` : "ml-2";

                    return (
                      <li
                        className={`font-bronmy font-normal mb-1 text-[#111010] ${indent}`}
                        {...props}
                      >
                        {children}
                      </li>
                    );
                  }
                },
                strong: ({ ...props }) => (
                  <strong
                    className="font-poppins font-semibold text-[#111010]"
                    {...props}
                  />
                ),
                em: ({ ...props }) => <em className="italic" {...props} />,
                h1: ({ ...props }) => (
                  <h1
                    className="text-xl font-poppins font-bold my-3"
                    {...props}
                  />
                ),
                h2: ({ ...props }) => (
                  <h2
                    className="text-lg font-poppins font-bold my-2 mb-3 mt-3 text-[#111010]"
                    {...props}
                  />
                ),
                h3: ({ ...props }) => (
                  <h3
                    className="text-md font-poppins font-bold my-1 mb-3 mt-3 text-[#111010]"
                    {...props}
                  />
                ),
                a: ({ ...props }) => (
                  <a
                    className="bg-[#009cde] text-white font-poppins font-normal underline"
                    {...props}
                  />
                ),
                code: ({ ...props }) => (
                  <code
                    className="bg-[#009cde] text-white rounded px-1 py-0.5 font-mono"
                    {...props}
                  />
                ),
                pre: ({ ...props }) => (
                  <pre
                    className="bg-[#009cde] text-white rounded-2xl p-2 font-mono overflow-x-auto"
                    {...props}
                  />
                ),
              }}
            >
              {activeSpeaker?.desc}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}
