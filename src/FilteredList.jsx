import React, { Component } from 'react';
// Named imports from the legacy react-bootstrap 0.32 API used in this course
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Maps the data value of each type to the label shown to the user
const TYPE_LABELS = {
    All: 'All',
    Fruit: 'Fruit',
    Vegetable: 'Vegetables'
};

/**
 * FilteredList
 * Owns the search text and selected type as state, filters the "items" prop
 * with both at once, and passes the result down to <List>.
 */
class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: '',   // text typed in the search box
            type: 'All'   // 'All', 'Fruit' or 'Vegetable'
        };
        this.onSearch = this.onSearch.bind(this);
        this.onFilter = this.onFilter.bind(this);
        this.filterItem = this.filterItem.bind(this);
    }

    // Runs on every keystroke; stores the new search text
    onSearch(event) {
        this.setState({ search: event.target.value });
    }

    // Runs when a dropdown option is chosen; eventKey is the option's data value
    onFilter(eventKey) {
        this.setState({ type: eventKey });
    }

    // Returns true when an item should be shown. Both conditions must pass (AND).
    filterItem(item) {
        const search = this.state.search.trim().toLowerCase();
        // An empty search string is found in every name, so it matches everything
        const nameMatches = item.name.toLowerCase().indexOf(search) !== -1;
        // "All" skips only the type check; search still applies
        const typeMatches = this.state.type === 'All' || item.type === this.state.type;
        return nameMatches && typeMatches;
    }

    render() {
        // Derived from props and state on every render, so it is never stale
        const visibleItems = this.props.items.filter(this.filterItem);
        const filtersActive = this.state.search.trim() !== '' || this.state.type !== 'All';

        return (
            <div className="card filtered-list">
                <h2>Produce</h2>
                <div className="filter-controls">
                    {/* Visually hidden label gives screen readers a name for the input */}
                    <label htmlFor="produce-search" className="visually-hidden">
                        Search produce by name
                    </label>
                    <input
                        id="produce-search"
                        type="text"
                        placeholder="Search..."
                        value={this.state.search}
                        onChange={this.onSearch}
                    />
                    <DropdownButton
                        id="produce-type-filter"
                        title={'Type: ' + TYPE_LABELS[this.state.type]}
                        onSelect={this.onFilter}
                    >
                        <MenuItem eventKey="All" active={this.state.type === 'All'}>All</MenuItem>
                        <MenuItem eventKey="Fruit" active={this.state.type === 'Fruit'}>Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable" active={this.state.type === 'Vegetable'}>Vegetables</MenuItem>
                    </DropdownButton>
                </div>

                {/* Visible feedback that filters are applied; announced by screen readers */}
                <p className="result-count" aria-live="polite">
                    Showing {visibleItems.length} of {this.props.items.length} items
                    {filtersActive ? ' (filters applied)' : ''}
                </p>

                {/* Pass the filtered array to the child through the items prop */}
                {visibleItems.length > 0
                    ? <List items={visibleItems} />
                    : <p className="empty-state">No items match your filters.</p>}
            </div>
        );
    }
}

export default FilteredList;
