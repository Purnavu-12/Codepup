import React, { useState } from 'react';
import Editor from 'react-simple-code-editor';
import { highlight, languages } from 'prismjs/components/prism-core';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/themes/prism.css';
import { lessons } from '../lessons';

interface LessonPageProps {
  lesson: string;
}

export const LessonPage: React.FC<LessonPageProps> = ({ lesson }) => {
  const lessonContent = lessons[lesson];
  const [code, setCode] = useState(lessonContent?.content.find(c => c.type === 'code')?.value || '');
  const [output, setOutput] = useState('');

  const handleRunCode = () => {
    try {
      const result = eval(code);
      setOutput(result);
    } catch (error) {
      setOutput(error.toString());
    }
  };

  if (!lessonContent) {
    return <div>Lesson not found</div>;
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-3xl font-bold text-center mb-6">{lessonContent.title}</h2>
      <div className="prose lg:prose-xl">
        {lessonContent.content.map((item, index) => {
          switch (item.type) {
            case 'text':
              return <p key={index}>{item.value}</p>;
            case 'image':
              return <img key={index} src={item.value} alt={item.alt} />;
            case 'code':
              return (
                <div key={index}>
                  <Editor
                    value={code}
                    onValueChange={c => setCode(c)}
                    highlight={c => highlight(c, languages.js, 'javascript')}
                    padding={10}
                    style={{
                      fontFamily: '"Fira code", "Fira Mono", monospace',
                      fontSize: 12,
                      border: '1px solid #ddd',
                      borderRadius: '4px'
                    }}
                  />
                  <button
                    onClick={handleRunCode}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2"
                  >
                    Run Code
                  </button>
                  {output && (
                    <pre className="bg-gray-100 p-4 rounded mt-2">{output}</pre>
                  )}
                </div>
              );
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};