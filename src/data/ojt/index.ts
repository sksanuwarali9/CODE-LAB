import type {OjtProject, OjtSectionId} from '../../types/ojt';
import {OJT_PART1_PROJECTS} from './part1WebAndSemantics';
import {OJT_PART2_PROJECTS} from './part2CoreElementsMediaTables';
import {OJT_PART3_PROJECTS} from './part3FormsAndBootstrap';
import {OJT_PART4_PROJECTS} from './part4CssCoreAndLayouts';
import {OJT_PART5_PROJECTS} from './part5CssAdvancedAndJsDom';
import {OJT_PART6_PROJECTS} from './part6JsEventsAndApps';

export const OJT_PROJECTS: OjtProject[] = [
  ...OJT_PART1_PROJECTS,
  ...OJT_PART2_PROJECTS,
  ...OJT_PART3_PROJECTS,
  ...OJT_PART4_PROJECTS,
  ...OJT_PART5_PROJECTS,
  ...OJT_PART6_PROJECTS,
];

export function getOjtProjectsBySection(section: 'ALL' | OjtSectionId): OjtProject[] {
  if (section === 'ALL') return OJT_PROJECTS;
  return OJT_PROJECTS.filter((p) => p.section === section);
}
