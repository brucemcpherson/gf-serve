# This is a repo to demonstrate the use of gas-fake serve

This is an Apps Script Add-on called ChordSnip. It's an example project to demonstrate the functionality of the gas-fake project and specifically the serve command to emulate Apps Script webapps and UI with the server side code executing in node.js. You can find the gas-fakes project at [https://github.com/mcpher/gas-fakes](https://github.com/mcpher/gas-fakes) and read about local development enablement.

## Preparation to run these tests

- clone the repo
- install gas-fakes cli - npm install -g @mcpher/gas-fakes
- install the api - npm install
- create some new test spreadsheets if you aare doing the add-on tests- you can copy the test sheets from these if you are doing the add-on tests
    - [Sankey Snip](https://docs.google.com/spreadsheets/d/1KkFLJ3F8ZLmb3Z0VKREL1IDek5xEgG939xir4Pi_sAY/edit?usp=drive_link)
    - [Chord Snip](https://docs.google.com/spreadsheets/d/1GIkJa9gTFjLhvDrAOnipzYomPWEKHOP9T0jWcz_74bQ/edit?gid=0#gid=0)
- in the folder you want to play with (for example chordsnip-gas-fakes-redux) go through the [gas-fakes installation and auth](https://github.com/mcpher/gas-fakes/blob/main/GETTING_STARTED.md)
- if you are doing the add-on tests, when asked by gas-fakes init for the document id, supply your spreadsheeet id.
- If you plan to push the end result to live apps script (using gas-fakes togas), then create an apps script project with clasp in the togas target folder.

You only need to run the auth part once. You can then either run gas-fakes init in each project again to change any parameters, or you can modify the .env file that gas-fakes creates in each project folder. These would be the values you're after:

    GF_SCRIPT_ID="the id of the receiving project". - this is used for the property service emulation
    GF_TARGET="the folder to receive the sanitized project to sent togas" - this is used by gas-fakes togas
    GF_DOCUMENT_ID="the id of the spreadsheet to use for local testing" - this is used by gas-fakes to emulate the activespreadsheet

Remember to check your .env file is in .gitignore if you plan to push to github.

Start up the server in the folder you want to test - read all about it [here](https://github.com/brucemcpherson/gas-fakes/blob/main/notes/local-web-development.md) and [here](https://ramblings.mcpher.com/local-apps-script-webapp-and-ui-emulation/)

