# claude.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This demo is supposed to show how we utilize an RDF profile file to display a profile web page for the user to see and edit their profile.

Prior to building the application, Claude Code will:
* Translate the hierarchy and values of [fields.md](fields.md) into an appropriate RDF structure using a RedHatProfile as the basis for sensible namespaces and formats for each field
* Each field should have additional property values for:
    * Visibility - defaults to "private" but could also be "public"
    * HTMLTemplate - that describes the rendering of the field into HTML using RHDS elements where appropriate 
* Generate five fake personas and their individual profile Turtle profile files
* Create a SHACL file to validate RedHatProfile entries where a username and email are required, but other fields are optional

The application will utilize Deno (for web server), HTML, CSS, vanilla JavaScript, and RHDS elements to help generate a simple application that does the following:
* Displays a polished RHDS UI
* Uses [rdflib.js](https://linkeddata.github.io/rdflib.js/doc/modules.html) for parsing individual profile files as well as HTMLTemplate values for fields to render the field on the page
* The UI will be built off of the hierarchy and values of a RedHatProfile
* Navigation between field groups will be done using the rh-navigation-vertical component

## Configuration

The entire application will just be a multi-page application where each field group has a separate page. There will be no profile information saved as this is just a demo.