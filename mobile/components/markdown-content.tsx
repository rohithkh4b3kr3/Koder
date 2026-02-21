import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Fonts } from '@/constants/theme';

type Block =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'code'; text: string }
  | { type: 'list'; items: string[] };

type MarkdownContentProps = {
  content: string;
};

const parseMarkdown = (raw: string): Block[] => {
  const lines = raw.split('\n');
  const blocks: Block[] = [];
  let codeBuffer: string[] = [];
  let listBuffer: string[] = [];
  let inCode = false;

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: 'list', items: [...listBuffer] });
      listBuffer = [];
    }
  };

  const flushCode = () => {
    if (codeBuffer.length > 0) {
      blocks.push({ type: 'code', text: codeBuffer.join('\n') });
      codeBuffer = [];
    }
  };

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      if (inCode) {
        flushCode();
        inCode = false;
      } else {
        flushList();
        inCode = true;
      }
      continue;
    }

    if (inCode) {
      codeBuffer.push(line);
      continue;
    }

    if (line.startsWith('# ')) {
      flushList();
      blocks.push({ type: 'heading', level: 1, text: line.replace('# ', '').trim() });
      continue;
    }

    if (line.startsWith('## ')) {
      flushList();
      blocks.push({ type: 'heading', level: 2, text: line.replace('## ', '').trim() });
      continue;
    }

    if (line.startsWith('### ')) {
      flushList();
      blocks.push({ type: 'heading', level: 3, text: line.replace('### ', '').trim() });
      continue;
    }

    if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      listBuffer.push(line.trim().slice(2));
      continue;
    }

    if (line.trim().length === 0) {
      flushList();
      continue;
    }

    flushList();
    blocks.push({ type: 'paragraph', text: line });
  }

  flushList();
  flushCode();

  return blocks;
};

export function MarkdownContent({ content }: MarkdownContentProps) {
  const blocks = useMemo(() => parseMarkdown(content), [content]);

  return (
    <View style={styles.container}>
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          const headingStyle =
            block.level === 1 ? styles.h1 : block.level === 2 ? styles.h2 : styles.h3;
          return (
            <ThemedText key={`${block.type}-${index}`} style={headingStyle}>
              {block.text}
            </ThemedText>
          );
        }

        if (block.type === 'code') {
          return (
            <View key={`${block.type}-${index}`} style={styles.codeBlock}>
              <Text style={styles.codeText}>{block.text}</Text>
            </View>
          );
        }

        if (block.type === 'list') {
          return (
            <View key={`${block.type}-${index}`} style={styles.list}>
              {block.items.map((item, itemIndex) => (
                <View key={`${block.type}-${index}-${itemIndex}`} style={styles.listItem}>
                  <Text style={styles.bullet}>•</Text>
                  <ThemedText style={styles.listText}>{item}</ThemedText>
                </View>
              ))}
            </View>
          );
        }

        return (
          <ThemedText key={`${block.type}-${index}`} style={styles.paragraph}>
            {block.text}
          </ThemedText>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 24,
  },
  h1: {
    fontSize: 26,
    fontWeight: '700',
  },
  h2: {
    fontSize: 20,
    fontWeight: '700',
  },
  h3: {
    fontSize: 18,
    fontWeight: '600',
  },
  list: {
    gap: 6,
    paddingLeft: 6,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bullet: {
    fontSize: 16,
    lineHeight: 22,
  },
  listText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  codeBlock: {
    borderRadius: 12,
    padding: 12,
    backgroundColor: '#0f172a',
  },
  codeText: {
    color: '#e2e8f0',
    fontFamily: Fonts.mono,
    fontSize: 14,
    lineHeight: 20,
  },
});
