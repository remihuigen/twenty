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

const getLocalizedStandardCommandMenuItemLabel = (label: string): string => {
  switch (label) {
    case 'Export to PDF':
      return t`Export to PDF`;
    case 'Delete':
      return t`Delete`;
    case 'Restore':
      return t`Restore`;
    case 'Destroy':
      return t`Destroy`;
    case 'Export':
      return t`Export`;
    case 'Update':
      return t`Update`;
    case 'Merge':
      return t`Merge`;
    case 'Import':
      return t`Import`;
    case 'Hide deleted':
      return t`Hide deleted`;
    case 'Edit Dashboard':
      return t`Edit Dashboard`;
    case 'Edit':
      return t`Edit`;
    case 'Save Dashboard':
      return t`Save Dashboard`;
    case 'Save':
      return t`Save`;
    case 'Cancel Edition':
      return t`Cancel Edition`;
    case 'Cancel':
      return t`Cancel`;
    case 'Duplicate Dashboard':
      return t`Duplicate Dashboard`;
    case 'Duplicate':
      return t`Duplicate`;
    case 'Activate Workflow':
      return t`Activate Workflow`;
    case 'Activate':
      return t`Activate`;
    case 'Deactivate Workflow':
      return t`Deactivate Workflow`;
    case 'Deactivate':
      return t`Deactivate`;
    case 'Discard Draft':
      return t`Discard Draft`;
    case 'Test Workflow':
      return t`Test Workflow`;
    case 'Test':
      return t`Test`;
    case 'See Active Version':
      return t`See Active Version`;
    case 'See Runs':
      return t`See Runs`;
    case 'See Versions History':
      return t`See Versions History`;
    case 'See Versions':
      return t`See Versions`;
    case 'Add a Node':
      return t`Add a Node`;
    case 'Tidy up Workflow':
      return t`Tidy up Workflow`;
    case 'Tidy up':
      return t`Tidy up`;
    case 'Duplicate Workflow':
      return t`Duplicate Workflow`;
    case 'See Version':
      return t`See Version`;
    case 'See Workflow':
      return t`See Workflow`;
    case 'Stop':
      return t`Stop`;
    case 'Retry':
      return t`Retry`;
    case 'Use as Draft':
      return t`Use as Draft`;
    case 'Search':
      return t`Search`;
    case 'Ask AI':
      return t`Ask AI`;
    case 'View Previous AI Chats':
      return t`View Previous AI Chats`;
    case 'Previous AI Chats':
      return t`Previous AI Chats`;
    case 'Reply':
      return t`Reply`;
    case 'Compose Email':
      return t`Compose Email`;
    case 'Compose':
      return t`Compose`;
    case 'Compose Campaign':
      return t`Compose Campaign`;
    case 'Campaign':
      return t`Campaign`;
    case 'Create new Campaign':
      return t`Create new Campaign`;
    case 'New Campaign':
      return t`New Campaign`;
    case 'Send Campaign':
      return t`Send Campaign`;
    case 'Send':
      return t`Send`;
    case 'Send Test Email':
      return t`Send Test Email`;
    case 'Go to Settings':
      return t`Go to Settings`;
    case 'Settings':
      return t`Settings`;
    case 'Go to Experience Settings':
      return t`Go to Experience Settings`;
    case 'Experience':
      return t`Experience`;
    case 'Go to Accounts Settings':
      return t`Go to Accounts Settings`;
    case 'Accounts':
      return t`Accounts`;
    case 'Go to Emails Settings':
      return t`Go to Emails Settings`;
    case 'Emails':
      return t`Emails`;
    case 'Go to Calendars Settings':
      return t`Go to Calendars Settings`;
    case 'Calendars':
      return t`Calendars`;
    case 'Go to General Settings':
      return t`Go to General Settings`;
    case 'General':
      return t`General`;
    case 'Go to Data Model Settings':
      return t`Go to Data Model Settings`;
    case 'Data Model':
      return t`Data Model`;
    case 'Go to Members Settings':
      return t`Go to Members Settings`;
    case 'Members':
      return t`Members`;
    case 'Go to Roles Settings':
      return t`Go to Roles Settings`;
    case 'Roles':
      return t`Roles`;
    case 'Go to Domains Settings':
      return t`Go to Domains Settings`;
    case 'Domains':
      return t`Domains`;
    case 'Go to Billing Settings':
      return t`Go to Billing Settings`;
    case 'Billing':
      return t`Billing`;
    case 'Go to MCP & APIs Settings':
      return t`Go to MCP & APIs Settings`;
    case 'MCP & APIs':
      return t`MCP & APIs`;
    case 'Go to Apps Settings':
      return t`Go to Apps Settings`;
    case 'Apps':
      return t`Apps`;
    case 'Go to AI Settings':
      return t`Go to AI Settings`;
    case 'AI':
      return t`AI`;
    case 'Go to Security Settings':
      return t`Go to Security Settings`;
    case 'Security':
      return t`Security`;
    case 'Go to Admin Panel Settings':
      return t`Go to Admin Panel Settings`;
    case 'Admin Panel':
      return t`Admin Panel`;
    case 'Go to Community Settings':
      return t`Go to Community Settings`;
    case 'Community':
      return t`Community`;
    case 'Send Email':
      return t`Send Email`;
    default:
      return label;
  }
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

  const objectMetadataItem = commandMenuContextApi.objectMetadataItem as {
    labelPlural?: string;
    labelSingular?: string;
  };
  const objectLabel = commandMenuContextApi.objectMetadataLabel;
  const objectLabelSingular = objectMetadataItem.labelSingular ?? objectLabel;
  const objectLabelPlural = objectMetadataItem.labelPlural ?? objectLabel;

  switch (item.engineComponentKey) {
    case EngineComponentKey.CREATE_NEW_RECORD:
      return {
        iconKey,
        label: t`Create new ${objectLabelSingular}`,
        shortLabel: t`New ${objectLabelSingular}`,
      };
    case EngineComponentKey.NAVIGATE_TO_NEXT_RECORD:
      return {
        iconKey,
        label: t`Navigate to next ${objectLabelSingular}`,
        shortLabel,
      };
    case EngineComponentKey.NAVIGATE_TO_PREVIOUS_RECORD:
      return {
        iconKey,
        label: t`Navigate to previous ${objectLabelSingular}`,
        shortLabel,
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
    case EngineComponentKey.UPDATE_MULTIPLE_RECORDS:
      return {
        iconKey,
        label: t`Update ${objectLabelPlural}`,
        shortLabel: t`Update`,
      };
    case EngineComponentKey.MERGE_MULTIPLE_RECORDS:
      return {
        iconKey,
        label: t`Merge ${objectLabelPlural}`,
        shortLabel: t`Merge`,
      };
    case EngineComponentKey.IMPORT_RECORDS:
      return {
        iconKey,
        label: t`Import ${objectLabelPlural}`,
        shortLabel: t`Import`,
      };
    case EngineComponentKey.EXPORT_VIEW:
      return { iconKey, label: t`Export View`, shortLabel: t`Export` };
    case EngineComponentKey.SEE_DELETED_RECORDS:
      return {
        iconKey,
        label: t`See deleted ${objectLabelPlural}`,
        shortLabel: t`Deleted ${objectLabelPlural}`,
      };
    case EngineComponentKey.CREATE_NEW_VIEW:
      return { iconKey, label: t`Create View`, shortLabel: t`Create View` };
    case EngineComponentKey.HIDE_DELETED_RECORDS:
      return {
        iconKey,
        label: t`Hide deleted ${objectLabelPlural}`,
        shortLabel: t`Hide deleted`,
      };
    case EngineComponentKey.EDIT_RECORD_PAGE_LAYOUT:
      return { iconKey, label: t`Edit Layout`, shortLabel: t`Edit Layout` };
    default:
      return {
        iconKey,
        label: getLocalizedStandardCommandMenuItemLabel(label),
        shortLabel: shortLabel
          ? getLocalizedStandardCommandMenuItemLabel(shortLabel)
          : shortLabel,
      };
  }
};
