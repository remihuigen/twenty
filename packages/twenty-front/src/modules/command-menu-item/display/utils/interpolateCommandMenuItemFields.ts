import { type CommandMenuContextApi, type Nullable } from 'twenty-shared/types';
import { interpolateCommandMenuItemTemplate } from 'twenty-shared/utils';
import { t } from '@lingui/core/macro';
import {
  EngineComponentKey,
  type CommandMenuItemFieldsFragment,
} from '~/generated-metadata/graphql';

type InterpolatedCommandMenuItemFields = {
  iconKey: Nullable<string>;
  label: string;
  shortLabel: Nullable<string>;
};

export const interpolateCommandMenuItemFields = (
  item: CommandMenuItemFieldsFragment,
  commandMenuContextApi: CommandMenuContextApi,
): InterpolatedCommandMenuItemFields => {
  const iconKey = interpolateCommandMenuItemTemplate({
    label: item.icon,
    context: commandMenuContextApi,
  });

  const label =
    interpolateCommandMenuItemTemplate({
      label: item.label,
      context: commandMenuContextApi,
    }) ?? item.label;

  const shortLabel = interpolateCommandMenuItemTemplate({
    label: item.shortLabel,
    context: commandMenuContextApi,
  });

  const objectLabel = commandMenuContextApi.objectMetadataLabel;

  switch (item.engineComponentKey) {
    case EngineComponentKey.CREATE_NEW_RECORD:
      return {
        iconKey,
        label: t`Create new ${objectLabel}`,
        shortLabel: t`New ${objectLabel}`,
      };
    case EngineComponentKey.DELETE_RECORDS:
      return {
        iconKey,
        label: t`Delete ${objectLabel}`,
        shortLabel: t`Delete`,
      };
    case EngineComponentKey.RESTORE_RECORDS:
      return {
        iconKey,
        label: t`Restore ${objectLabel}`,
        shortLabel: t`Restore`,
      };
    case EngineComponentKey.DESTROY_RECORDS:
      return {
        iconKey,
        label: t`Permanently destroy ${objectLabel}`,
        shortLabel: t`Destroy`,
      };
    case EngineComponentKey.ADD_TO_FAVORITES:
      return { iconKey, label: t`Add to Favorites`, shortLabel };
    case EngineComponentKey.REMOVE_FROM_FAVORITES:
      return { iconKey, label: t`Remove from Favorites`, shortLabel };
    case EngineComponentKey.EXPORT_RECORDS:
      return {
        iconKey,
        label: t`Export ${objectLabel}`,
        shortLabel: t`Export`,
      };
    case EngineComponentKey.IMPORT_RECORDS:
      return {
        iconKey,
        label: t`Import ${objectLabel}`,
        shortLabel: t`Import`,
      };
    case EngineComponentKey.EXPORT_VIEW:
      return { iconKey, label: t`Export View`, shortLabel: t`Export` };
    case EngineComponentKey.SEE_DELETED_RECORDS:
      return { iconKey, label: t`See deleted ${objectLabel}`, shortLabel };
    case EngineComponentKey.CREATE_NEW_VIEW:
      return { iconKey, label: t`Create View`, shortLabel: t`Create View` };
    case EngineComponentKey.HIDE_DELETED_RECORDS:
      return {
        iconKey,
        label: t`Hide deleted ${objectLabel}`,
        shortLabel: t`Hide deleted`,
      };
    case EngineComponentKey.EDIT_RECORD_PAGE_LAYOUT:
      return { iconKey, label: t`Edit Layout`, shortLabel: t`Edit Layout` };
    default:
      return { iconKey, label, shortLabel };
  }
};
