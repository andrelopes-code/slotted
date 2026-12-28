import { Glyph, Icon } from '@slotted/react/icon';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';

export default function TabBarStates() {
  return (
    <TabBar aria-label="Offline" defaultValue="orders" position="static">
      <TabBarItem href="#overview" value="overview">
        <TabBarIcon>
          <Icon>
            <Glyph name="trending-up" />
          </Icon>
        </TabBarIcon>
        <TabBarLabel>Overview</TabBarLabel>
      </TabBarItem>
      <TabBarItem href="#orders" value="orders">
        <TabBarIcon>
          <Icon>
            <Glyph name="inbox" />
          </Icon>
        </TabBarIcon>
        <TabBarLabel>Orders</TabBarLabel>
      </TabBarItem>
      <TabBarItem disabled href="#messages" value="messages">
        <TabBarIcon>
          <Icon>
            <Glyph name="cloud-off" />
          </Icon>
        </TabBarIcon>
        <TabBarLabel>Messages</TabBarLabel>
      </TabBarItem>
      <TabBarItem href="#alerts" value="alerts">
        <TabBarIcon>
          <Icon>
            <Glyph name="bell" />
          </Icon>
        </TabBarIcon>
        <TabBarLabel>Alerts</TabBarLabel>
      </TabBarItem>
    </TabBar>
  );
}
