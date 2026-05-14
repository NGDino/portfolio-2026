import ReactMarkdown from "react-markdown"

interface MDXRemoteProps {
  source: string
}

export function MDXRemote({ source }: MDXRemoteProps) {
  return <ReactMarkdown>{source}</ReactMarkdown>
}
