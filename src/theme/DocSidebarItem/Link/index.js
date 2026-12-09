import React from 'react';
import clsx from 'clsx';
import {usePluginData} from '@docusaurus/useGlobalData';
import Link from '@theme-original/DocSidebarItem/Link';

// Wrap de @theme/DocSidebarItem/Link: marca com "Novo" ou "Atualizado"
// as páginas mexidas nos últimos 30 dias. As datas vêm do git, no build
// (src/plugins/selosMenu.js); o selo é desenhado pelo CSS (.selo-menu).
export default function DocSidebarItemLink(props) {
  const {selos = {}} = usePluginData('selos-menu') ?? {};
  const selo = selos[props.item.href];
  if (!selo) return <Link {...props} />;

  return (
    <Link
      {...props}
      item={{
        ...props.item,
        className: clsx(props.item.className, 'selo-menu', `selo-menu--${selo}`),
      }}
    />
  );
}
