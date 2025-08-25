# Your code should include a README file including the following items:

## Description of the problem and solution;
For my solution, I implemented the frontend focused portion. I wanted to show the list of food trucks in an interface built with React.

I didn't implement an API to get the data, but I converted the CSV data file to JSON first for easier parsing and displayed the food truck data based on the user search filters.

I ended up having a useState for every search value, but maybe using React dispatch or useReducer would have reduced the code written.


## Reasoning behind your technical/architectural decisions

The core features I needed was a search feature and a list feature.

For the search feature, I decided to make it as easy to understand as possible, so instead of having a useReducer, I just passed in all the search states that I needed to keep track of into the SearchBar component. Then I filtered the data based on the search items. Each search item was also debounced, so that the user input would not trigger a search immediately.

For the list feature, I broke up the list and the list items in to separate components, which made it easier for me to keep track of list items. Nothing super crazy here, I just liked the separation.


## Critique section:
- What would you have done differently if you had spent more time on this?
  - I would've definitely added pagination. I tried a bit to get offset pagination to work, but there were some issues, so I ultimately decided to move on and focus on the core features.
  - I also wanted to spend more time on the design portion, making it more appealing, and adding some aria-labels and improvements in accessibility.
  - Separating the API call using Express or FastAPI to get the data behind an actual API with authorization would've improved security.
  - I should've used a full UI library like React Material UI to design everything.
  - The way I structured my useStates could be improved, maybe having objects for the locations.

- What are the trade-offs you might have made?
  - I wrote a lot more code than I needed to in exchange for having to not write complex code.
  - I didn't have any pagination or lazy loading, because they were difficult to implement.

- What are the things you left out?
  - Pagination
  - Accessibility
  - Multiple laguage support

- What are the problems with your implementation and how would you solve them if we had to scale the application to a large number of users?
- My implementation loads all the data at once. I would need to fully implement pagination, which would help the user experience and make page load a little faster.
- I would definitely need acessibility and multiple language support using i18n libraries.
- I could probably consolidate the same food truck brands, and just have a list of different locations.

## Please document any steps necessary to run your solution and your tests.
I used pnpm
`pnpm install` to get all the dependencies
`pnpm run dev` to run the application
`pnpm test` to run automated tests